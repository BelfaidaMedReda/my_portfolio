# Introduction

Proximal Policy Optimization (PPO) stabilizes policy-gradient training by limiting how much a policy can change in a single update.

## The PPO Objective

For a probability ratio

$$
r_t(\theta)=
\frac{\pi_\theta(a_t\mid s_t)}
{\pi_{\theta_{\text{old}}}(a_t\mid s_t)},
$$

PPO uses a clipped surrogate objective:

$$
L^{CLIP}(\theta)=
\mathbb{E}_t\left[
\min\left(
r_t(\theta)\hat A_t,
\operatorname{clip}(r_t(\theta),1-\epsilon,1+\epsilon)\hat A_t
\right)
\right].
$$

## Why Clipping Helps

Clipping discourages updates that move the policy too far from the previous policy. A typical PPO loss combines policy, value, and entropy terms:

$$
L(\theta)=
\mathbb{E}_t\left[
L^{CLIP}(\theta)
-c_1L^{VF}(\theta)
+c_2S[\pi_\theta](s_t)
\right].
$$

### Generalized Advantage Estimation

The advantage estimate $\hat A_t$ is commonly computed with generalized advantage estimation:

$$
\hat A_t^{GAE(\gamma,\lambda)}
=\sum_{l=0}^{T-t}(\gamma\lambda)^l\delta_{t+l},
\qquad
\delta_t=r_t+\gamma V(s_{t+1})-V(s_t).
$$

## Training Outline

1. Collect trajectories with the old policy.
2. Compute advantages.
3. Optimize the clipped objective for several epochs.
4. Repeat rollout and update.

```python
ratio = new_log_prob.exp() - old_log_prob.exp()
clipped = ratio.clamp(1 - epsilon, 1 + epsilon)
loss = -torch.min(ratio * advantage,
                 clipped * advantage).mean()
```

## Conclusion

PPO trades exact policy improvement guarantees for a practical and reliable update rule.
